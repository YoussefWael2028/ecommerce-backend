import Joi from 'joi';

export const createOrderSchema = Joi.object({
  address: Joi.string().required(),
});
