class ExpressError extends Error{
    constructor(statusCode,message){
        super(message);
        this.statusCode=statusCode;
        //this.message =messsage;
    }
}
module.exports = ExpressError;