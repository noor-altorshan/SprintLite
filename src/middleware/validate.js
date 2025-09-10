function validate(schema) {
  return (req, res, next) => {
    const obj = ['POST','PUT','PATCH'].includes(req.method) ? req.body : req.query;
    const { error, value } = schema.validate(obj, { abortEarly: false, stripUnknown: true });

    if (error) {
      return res.status(422).json({ error: { message: 'Validation failed', details: error.details } });
    }

    if (['POST','PUT','PATCH'].includes(req.method)) req.body = value;
    else req.query = value;

    return next();
  };
}

module.exports = { validate };
