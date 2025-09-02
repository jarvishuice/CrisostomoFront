import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import MainLayout from "./templates/MainLayout";
import { authLoader } from "./utils/authLoader";
import LoginPage from "./pages/LoginPage";
import GalleryTest from "./templates/GalleryTest";



const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, // Este contiene el <Outlet />
   loader:authLoader,
    children: [
      {
        index: true,
        element: <h1>index </h1>,
      },
      {
        path: "Test",
        element: <GalleryTest></GalleryTest>,
      },
    
    ],
  },
  { path: "/login", element: <LoginPage></LoginPage> },
  { path: "/register", element: <h1>register</h1> },
  
]);

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<ChatPage />} />
//         <Route path="/Login" element={<LoginPage />} />
//         <Route path="/Test" element={<TextToSpeech />} />
//       <Route path="/Main" element={<MainLayout />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
function App() {
  return <RouterProvider router={router} />;
}

export default App;
