import{useState} from "react";

const Login = () => {
    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();//page refresh nhi hoga
        console.log( username,password);
    };

return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl space-y-6"
    >
      <h1 className="text-3xl font-bold text-center text-gray-800">
        Welcome Back
      </h1>

      <p className="text-center text-gray-500">
        Login to your account
      </p>

      <input
        type="text"
        name="username"
        value={username}
        placeholder="Enter Username"
        onChange={(e) => setUsername(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
      />

      <input
        type="password"
        name="password"
        value={password}
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
      />

      <button
        type="submit"
        className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 active:scale-95 transition duration-200 shadow-md"
      >
        Login
      </button>
    </form>
  </div>
);
};
export default Login;
