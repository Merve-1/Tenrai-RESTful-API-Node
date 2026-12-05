class Logger {
    //after singleton
    static instance;


    constructor(){
        //before singleton
        //this.logs =[];

        if(Logger.instance){
            return Logger.instance;
        }
        this.logs = [];
        Logger.instance = this;
        
    }
    get count(){
        return this.logs.length;
    }
    log(message){
        const timestamp = new Date().toISOString();
        this.logs.push({message, timestamp});
        console.log(`${timestamp} - ${message}`);

    }
}
export default new Logger();