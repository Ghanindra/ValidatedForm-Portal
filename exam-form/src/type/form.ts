 export type payment_status="pending"|"approved"|"rejected"
export type gender="male"|"female"
export interface Forms{
    name:string,
        email:string,
        phone:number,
        address:string,
        gender:gender
        dob:string,
       semester:string,
       program:string,
       photo:File|null,
       status:payment_status
       
}

