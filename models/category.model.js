import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
});

const Category = mongoose.model('Category', categorySchema, 'categories');

// Default categories to include in DB
const defaultCategories = [
    { name: "Technology", slug: "technology" },
    { name: "Health & Fitness", slug: "health-fitness" },
    { name: "Travel", slug: "travel" },
    { name: "Food & Recipes", slug: "food-recipes" },
    { name: "Lifestyle", slug: "lifestyle" },
    { name: "Education", slug: "education" },
    { name: "Business & Finance", slug: "business-finance" },
    { name: "Entertainment", slug: "entertainment" },
    { name: "Personal Development", slug: "personal-development" },
    { name: "Science", slug: "science" }
];

// Insert default categories if they don't exist
defaultCategories.forEach(async (cat) => {
    try {
        const exists = await Category.findOne({ slug: cat.slug });
        if (!exists) {
            await Category.create(cat);
            console.log(`Category "${cat.name}" added to DB`);
        }
    } catch (err) {
        console.error(err);
    }
});

export default Category;
