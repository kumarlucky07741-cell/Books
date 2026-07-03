import Book from '../models/book-model.js';
export const handleAddBook = async (req, res) => {
    console.log("Request Body:", req.body); // Log the request body for debugging
    try{
    let {title, author, year} = req.body;
    if(!title || !author || !year){
        return res.status(400).json({
            message: "All fields are required"
        });
    }
    const newlyCreateBook =await Book.create({title,author,year});
            if(!newlyCreateBook){
              res.status(400).json({
                message:"Unable to fetch data",
            }); 
            }
            res.status(200).json({
                message:"Book Created Succesfully",
                data:newlyCreateBook,
            })
    }
    catch(err){
        console.log("opps! error occurred:", err);
        res.status(500).json({message: "Internal Server Error"});
}}


export const handleGetBooks = async (req,res)=>{
    try{
        res.status(200).json({
           message:"Book fetched succesfully",
           data: await Book.find({}),
        }
        )
        console.log(response)
    }
    catch(err){
        console.log("opps! error occurred:", err);
        res.status(500).json({message: "Internal Server Error"});
    }
}