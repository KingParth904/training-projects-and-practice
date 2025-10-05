
const object1 = {
    message : 'Hello Parth', 
    age : 22
}

 const { message , age } = object1

 console.log(message)
 console.log(age)

 const object2 = {
    message,
    
    method(){
        
        console.log("Testing the method")
    }
 };

 console.log(object2)