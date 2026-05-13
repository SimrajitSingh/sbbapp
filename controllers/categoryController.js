// controllers/categoryController.js
import Category from '../models/productModels.js';

export const getCategoriesController = async (req, res) => {
try {
 // Fetch categories from the database
 const categories = await Category.getCategories();

 if (!categories || categories.length === 0) {
   return res.status(404).json({ success: false, message: 'No categories found' });
 }

 // Set the response Content-Type as application/json explicitly
 res.setHeader('Content-Type', 'application/json');  // Ensuring JSON response
 return res.status(200).json({
   message: "Categories fetched successfully", 
   success: true,
   categories
 });
} catch (err) {
 console.error('Error fetching categories:', err);
 return res.status(500).json({ success: false, message: 'Database error', error: err });
}
};