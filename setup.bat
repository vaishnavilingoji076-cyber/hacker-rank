@echo off
echo 🚀 Installing backend dependencies...
cd backend
call npm install

echo 🚀 Installing frontend dependencies...
cd ..\frontend
call npm install

echo ✅ Setup complete!
echo.
echo 📝 Next steps:
echo 1. Create .env file in backend folder (copy from .env.example)
echo 2. Make sure MongoDB is running
echo 3. Start backend: cd backend ^&^& npm run dev
echo 4. Start frontend: cd frontend ^&^& npm run dev
echo.
echo 🌐 Frontend will run on http://localhost:3000
echo 🔌 Backend will run on http://localhost:5000
