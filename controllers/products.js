const Product = require('../models/product')


const getAllProductsStatic = async (req,res)=>{
  const search = "a"
   const products = await Product.find({
    name:{$regex:search,$options:"i"}
  })
  res.status(200).json({products,nbHits:products.length})
}


const getAllProducts = async (req,res)=>{

  const {featured,company,name,sort,fields,numericFilter} = req.query
  
  const queryObject = {}
  
  if(featured){
    queryObject.featured = featured === "true" ? true : false
  }
  
  if(company){
    queryObject.company = company
  }
  
  
  if(name){
    queryObject.name = {$regex:name,$options:"i"}
  }
  
  //filter numerically

    if (numericFilter) {
    const operatorMap = {
      '>': '$gt',
      '>=': '$gte',
      '=': '$eq',
      '<': '$lt',
      '<=': '$lte',
    };
    const regEx = /\b(<|>|>=|=|<|<=)\b/g;
    let filters = numericFilter.replace(
      regEx,
      (match) => `-${operatorMap[match]}-`
    );
    const options = ['price', 'rating'];
    filters = filters.split(',').forEach((item) => {
      const [field, operator, value] = item.split('-');
      if (options.includes(field)) {
        queryObject[field] = { [operator]: Number(value) };
      }
    });
  }

  let result =  Product.find(
    //if you were to use req.query normally inside find, this would result in a strict AND operation but with this method, its kinda like a OR operation
    queryObject
  )
  //sort
    if(sort){
      const sortList = sort.split(',').join(" ")
      result = result.sort(sortList) 
    }else{
      result = result.sort('createdAt')
    }
//select number of fields to be shown
    if(fields){
      const fieldList = fields.split(",").join(" ")
      result = result.select(fieldList)
    }

    //pagination
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) ||  10
    const skip = (page -1) * limit;


    result = result.skip(skip).limit(limit)
    const products = await result
  
  res.status(200).json({products,nbHits:products.length})
}

module.exports = {
    getAllProducts,getAllProductsStatic
}
