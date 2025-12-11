import { Injectable, ConsoleLogger } from '@nestjs/common';
import * as fs from 'fs'
import { promises as fspromises } from 'fs';
import * as path from 'path'
@Injectable()
export class MyLoggerService extends ConsoleLogger{
    private dirname = path.join(__dirname,'..','..','logs');
    private filename = path.join(__dirname,'..','..','logs','logs_file.log');
    async logToFile(entry){
        const formattedEntry = `${Intl.DateTimeFormat('en-US',{dateStyle:"short",
            timeStyle: "short",
            timeZone:"America/Chicago",
        }).format(new Date())}\t${entry}\n`

        try{
            if(!fs.existsSync(this.dirname))
                await fspromises.mkdir(this.dirname)
            await fspromises.appendFile(this.filename,formattedEntry)
        }catch(e){
            if(e instanceof Error){
                console.error(e.message)
            }
        }
    }


    log(message: any, context?: string){
        const entry = `${context}\t${message}`
        this.logToFile(entry)
        super.log(message, context)
    }
    error(message: any, stackOrContext?: string){
        const entry = `${stackOrContext}\t${message}`
        this.logToFile(entry)
        super.error(message, stackOrContext)
    }
    
}
