const asyncHandler =(requestHandler) => {
    return (req,res,next)=>{
        Promise.resolve(requestHandler(req,res,next)).
        catch((err)=>next(err))
     }
}



export {asyncHandler}


/* ONE OF THE ASYNC TRY CATCH METHOD
const asyncHandler =(fn) => async(req,res,next) => {   //wrapper function
try{
    await fn(req,res,next)
}
catch(error){
   res.status(error.code||500).json({
    success:false,
    message:error.message
   })
}

}
*/