import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Homepage from "./pages/Homepage";

import TourPage from "./componets/tour";






const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
       <Route path="/tour" element={<TourPage/>}/>
      
      
       
       
   
     
      
   

        
          

          
        
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);