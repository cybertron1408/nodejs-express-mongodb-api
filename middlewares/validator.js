const Joi = require('joi');

exports.signupSchema = Joi.object({
    email: Joi.string().min(6).max(60).required().email({
        tlds: { allow: ['com', 'net'] }
    }),
    password: Joi.string()
        .required()
        .pattern(new RegExp('^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$'))
        .message('Password must be at least 8 characters long, contain at least one uppercase letter and one special character.')
});
exports.signinSchema = Joi.object({
    email: Joi.string().min(6).max(60).required().email({
        tlds: { allow: ['com', 'net'] }
    }),
    password: Joi.string()
        .required()
        .pattern(new RegExp('^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$'))
        .message('Password must be at least 8 characters long, contain at least one uppercase letter and one special character.')
});

exports.acceptCodeSchema = Joi.object({
    email: Joi.string().min(6).max(60).required().email({
        tlds: { allow: ['com', 'net'] }
    }),
    providedCode: Joi.number().required()
})

exports.changePasswordSchema = Joi.object({
    newPassword: Joi.string()
        .required()
        .pattern(new RegExp('^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$'))
        .message('Password must be at least 8 characters long, contain at least one uppercase letter and one special character.'),
    oldPassword: Joi.string()
        .required()
        .pattern(new RegExp('^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$'))
        .message('Password must be at least 8 characters long, contain at least one uppercase letter and one special character.')

})
exports.acceptFPCodeSchema = Joi.object({
    email: Joi.string().min(6).max(60).required().email({
        tlds: { allow: ['com', 'net'] }
    }),
    providedCode: Joi.number().required(),
    newPassword: Joi.string()
        .required()
        .pattern(new RegExp('^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$'))
        .message('Password must be at least 8 characters long, contain at least one uppercase letter and one special character.'),
})

exports.createPostSchema = Joi.object({
    title: Joi.string().min(6).max(60).required(),
    description: Joi.string().min(3).max(600).required(),
    userId: Joi.string().required()
})