export const successRes = (res, status, message, data = null) => {
    return res.status(status).json({
        success: true,
        message,
        data
    });
};

export const errorRes = (res, status, message, data = null) => {
    return res.status(status).json({
        success: false,
        message,
        data
    });
};