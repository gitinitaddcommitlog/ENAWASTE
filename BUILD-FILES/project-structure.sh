# Create project using Vite with React template
npm create vite@latest enawaste-website -- --template react
cd enawaste-website

# Install dependencies
npm install
npm install -D tailwindcss postcss autoprefixer
npm install react-router-dom react-icons @emailjs/browser
npx tailwindcss init -p

# Create directory structure
mkdir -p public/images/{hero,team,services,partners}
mkdir -p src/{components,layouts,pages,context,hooks,utils,assets,styles}