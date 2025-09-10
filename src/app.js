const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const passport = require('passport');
const createError = require('http-errors');
const { initPassport } = require('./middleware/auth');
const { errorHandler } = require('./middleware/errorHandler');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const app = express();

// Middlewares
app.use(express.json());
app.use(morgan('dev'));
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));

// ✅ Rate limit على الـ Auth endpoints
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10), // 1 min
  max: parseInt(process.env.RATE_LIMIT_MAX || '20', 10), // 20 requests
});
app.use('/api/auth', limiter);

// ✅ Passport strategies
initPassport(passport);
app.use(passport.initialize());

// ✅ API Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/users', require('./routes/users.routes'));
app.use('/api/projects', require('./routes/projects.routes'));
app.use('/api/sprints', require('./routes/sprints.routes'));
app.use('/api/issues', require('./routes/issues.routes'));
app.use('/api/comments', require('./routes/comments.routes'));

// ✅ Swagger Docs
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ✅ Health check
app.get('/health', (req, res) => res.json({ ok: true }));

// ❌ 404 Handler
app.use((req, res, next) => next(createError(404, 'Not Found')));

// ❌ Error handler
app.use(errorHandler);

module.exports = app;
