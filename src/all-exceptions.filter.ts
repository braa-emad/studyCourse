import { Catch, ArgumentsHost, HttpException, HttpStatus  } from "@nestjs/common";
import { BaseExceptionFilter } from "@nestjs/core";
import { Request, Response } from "express";
import { MyLoggerService } from "./my-logger/my-logger.service";
import { MongooseError } from "mongoose";

type MyResponseObj= {
    statusCode: number,
    timeStamp: string,
    path: string,
    response: object | string
}
@Catch()
export class allExceptionsFilter extends BaseExceptionFilter{
 private readonly logger = new MyLoggerService(allExceptionsFilter.name)

 catch(exception: unknown, host: ArgumentsHost) {
     const ctx = host.switchToHttp();
     const response = ctx.getResponse<Response>();
     const request = ctx.getRequest<Request>();
     const myResponseObj: MyResponseObj = {
        statusCode: 500,
        timeStamp: new Date().toISOString(),
        path: request.url,
        response: ""
     }



     if( exception instanceof HttpException){
        myResponseObj.statusCode = exception.getStatus()
        myResponseObj.response = exception.getResponse()
     }else if (exception instanceof MongooseError){
        myResponseObj.statusCode = 422,
        myResponseObj.response = exception.message.replaceAll(/\n/g, '')
     }
     else{
        myResponseObj.statusCode = HttpStatus.INTERNAL_SERVER_ERROR,
        myResponseObj.response = "Internal Server Error"
     }

     response.status(myResponseObj.statusCode).json(myResponseObj)

     this.logger.error(myResponseObj.response, allExceptionsFilter.name)
     super.catch(exception, host)
 }
}