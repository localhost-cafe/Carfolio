const Joi = require('joi');

const envSchema = Joi.object({
  JWT_SECRET: Joi.string().required()
}).unknown(true);

const { error, value } = envSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

module.exports = {
  JWT_SECRET: value.JWT_SECRET
};
