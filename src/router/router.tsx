import { createBrowserRouter } from 'react-router-dom';
// import ProductList from '../pages/ex2/ProductList';
// import ProductDetail from '../pages/ex2/ProductDetail';
// import Navbar from '../components/Navbar';
// import Home from '../pages/ex1/Home';
// import About from '../pages/ex1/About';
// import Contact from '../pages/ex1/Contact';
// const Layout = ({ children }: { children: React.ReactNode }) => (
//   <>
//     <Navbar />
//     {children}
//   </>
// );
// import TaskList from '../pages/ex3/TaskList';
// import TaskDetail from '../pages/ex3/TaskDetail';
// import ProductList from '../pages/ex4/ProductList';
// import BlogLayout from "../pages/ex5/BlogLayout";
// import Posts from "../pages/ex5/Posts";
// import PostDetail from "../pages/ex5/PostDetail";
// import Header06 from "../pages/ex6/Header06";
// import Product06 from "../pages/ex6/Product06";
// import Detail06 from "../pages/ex6/Detail06";
// import Home06 from "../pages/ex6/Home06";
// import NotFound from "../pages/ex7/NotFound";
// import Home07 from "../pages/ex7/Home07";
// import About07 from "../pages/ex7/About07";
// import Login from "../pages/ex8/Login";
// import Register from "../pages/ex8/Register";
const router = createBrowserRouter([
    //Bai 1
//   {
//     path: '/',
//     element: <Layout><Home /></Layout>,
//   },
//   {
//     path: '/about',
//     element: <Layout><About /></Layout>,
//   },
//   {
//     path: '/contact',
//     element: <Layout><Contact /></Layout>,
//   },
//Bai 2
//   {
//     path: '/products',
//     element: <ProductList />,
//   },
//   {
//     path: '/products/:id',
//     element: <ProductDetail />,
//   },
// Bai 3
//  {
//     path: '/',
//     element: <TaskList />,
//   },
//   {
//     path: '/task/:id',
//     element: <TaskDetail />,
//   },
// Bai 4
// {
//     path: '/products',
//     element: <ProductList />,
//   },
//Bai 5
// {
//     path: "/blog",
//     element: <BlogLayout />,
//     children: [
//       { path: "posts", element: <Posts /> },
//       { path: "posts/:id", element: <PostDetail /> },
//     ],
//   },
//Bai 6
//   {
//     path: "/",
//  element: <Header06 />,
//     children: [
//       { index: true, element: <Home06 /> },
//       { path: "product06", element: <Product06 /> },
//       { path: "detail06", element: <Detail06 /> },
//     ],
//   },
//Bai 7
//  { path: "/home07", element: <Home07 /> },
//   { path: "/about07", element: <About07 /> },
//     { path: "*", element: <NotFound /> },
//Bai 8
// { path: "/login", element: <Login /> },
//   { path: "/register", element: <Register /> },
]);

export default router;