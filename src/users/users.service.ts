import { BadRequestException, HttpException, Injectable, HttpStatus } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdatedUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, ObjectId } from 'mongoose';
import { User } from './schemas/user.schema'; 
@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<User> ){}
    findAll(role?: "ADMIN" | "USER" | "OWNER"){
        if(role){
            return this.userModel.find({role})
        }
        return this.userModel.find();
    }

    async findOne(id:string){
        const valid = mongoose.Types.ObjectId.isValid(id)

        if(!valid) throw new BadRequestException("not valid id");

        const user =  await this.userModel.findById(id)
        if(!user) throw new NotFoundException(" User not found")
        return user
    }

    create(createUserDto :CreateUserDto){
        const newUser = new this.userModel(createUserDto);
        return newUser.save()
    }

    async update(id: string, updatedUserDto: UpdatedUserDto){
        const valid = mongoose.Types.ObjectId.isValid(id)

        if(!valid) throw new BadRequestException("not valid id");
        
        const updatedUser =  await this.userModel.findByIdAndUpdate(id,updatedUserDto, {new: true})
        
        if(!updatedUser){
            throw new NotFoundException("User not found")
        }
        return updatedUser;

    }
    async delete(id:string){
        const valid = mongoose.Types.ObjectId.isValid(id)
        if(!valid) throw new BadRequestException("not valid id");
        const user = await this.userModel.findByIdAndDelete(id)
        if(!user) throw new NotFoundException("User not found")
        return HttpStatus.NO_CONTENT
    }
}
