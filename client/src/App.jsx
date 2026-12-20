import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { HashRouter, Route, Routes } from "react-router-dom";
import { fetchAllQuestions } from "./actions/question";
import { fetchAllUsers } from "./actions/users";
import Layout from "./components/Layout/Layout";
import Navbar from "./components/Navbar/Navbar";
import AskQuestion from "./pages/AskQuestion/AskQuestion";
import Auth from "./pages/Auth/Auth";
import NotFound from "./pages/NotFound";
import QuestionDetails from "./pages/Questions/QuestionDetails";
import Questions from "./pages/Questions/Questions";
import Tags from "./pages/Tags/Tags";
import UserProfile from "./pages/UserProfile/UserProfile";
import Users from "./pages/Users/Users";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAllUsers());
    dispatch(fetchAllQuestions());
  }, [dispatch]);

  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Questions home />} />
          <Route path="/Questions" element={<Questions />} />
          <Route path="/Questions/:id" element={<QuestionDetails />} />
          <Route path="/Tags" element={<Tags />} />
          <Route path="/Users" element={<Users />} />
          <Route path="/Users/:id" element={<UserProfile />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<Layout plain />}>
          <Route path="/Auth" element={<Auth />} />
          <Route path="/AskQuestion" element={<AskQuestion />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
