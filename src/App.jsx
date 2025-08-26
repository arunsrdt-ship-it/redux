import React, { useEffect, useState } from "react";
import { addTodo, removeTodo } from "./features/todos/TodoSlice";
import { useSelector, useDispatch } from "react-redux";
import { fetchPosts } from "./features/post/PostSlice";

const App = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.list);
  const yous = useSelector((state) => state.posts.list);

  const { list: posts, status, error } = useSelector((state) => state.posts);

  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      dispatch(fetchPosts());
    }, 2000);
  }, [dispatch]);

  console.log(status);

  return (
    <>
      {status === "loading" && <p>Loading.....</p>}
      {status === "error" && <p>Failed.....</p>}
      {status === "succeeded" && (
        <ul>
          {posts.map((item) => (
            <li key={item.id}>
              {item.title} ,{item.body}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default App;
