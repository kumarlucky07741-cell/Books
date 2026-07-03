import Book from '../models/book-model.js';

// 1! ADD A BOOK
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

// 2! GET ALL BOOks
export const handleGetBooks = async (req,res)=>{
  try{
const allBooks =await Book.find({})
if(allBooks.length===0){
return res.status(404).json({
    message :"no books availabel"
})
}
res.status(200).json({
    message:"All books fetched",
    data:allBooks
})
  }
  catch(err){
    res.status(400).json({
        message:"something went wrong",
        error
    })
  }
}

// 3! DELETE  SINGLE BOOK
export const handleDeleteIdBook=async(req,res)=>{
try{
const bookId=req.params.id
const deletedBook=await Book.findByIdAndDelete(bookId);
if(!deletedBook){
    return res.status(400).json({
        message:"not delete any data"

    })
}
res.status(200).json({
    message:"Book deleted ",
    data:deletedBook,
})
}
catch(err){
    res.status(404).json({
        message:"something went wrong",
        error
    })
  } 

}

// 4! DELETE  ALL BOOK
export const handleDeleteAllBook=async(req,res)=>{
try{
const data=await Book.deleteMany({});
if(!data.acknowledged){
    return res.status(400).json({
        message:"not delete any data"

    })
}
res.status(200).json({
    message:"Book All deleted ",
})
}
catch(err){
    res.status(404).json({
        message:"something went wrong",
        error
    })
  } 

}

// 5! Get Single BOOk
export const handleGetSngleBook=async(req,res)=>{
try{
const BookID =req.params.id;
const myBook= await Book.findById(bookID)
if(!myBook){
    return res.status(404).json({
        message:"Books not found"
    })
}
res.status(200).json({
    message:"book find successfully",
    data:myBook,

})
}
catch(err){
    res.status(404).json({
        message:"something went wrong",
        error
    })
  } 

}

// 6!  Edit A BOOK
export const handleEditBook=async(req,res)=>{
try{
const bookId=req.params.id
const newBookData=req.body
const newlyUpdateBook= await Book.findByIdAndUpdate(bookId,newBookData,{new:true});
if(!newlyUpdateBook){
    return res.status(400).json({
        message:"unable to update a book"
    })
}
res.status(200).json({
    message:"Book Update succesfully",
    data:newlyUpdateBook,
});

}
catch(err){
    res.status(404).json({
        message:"something went wrong",
        error
    })
  } 

}
