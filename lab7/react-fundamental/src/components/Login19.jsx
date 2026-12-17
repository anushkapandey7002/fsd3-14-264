const Login19 = () => {
   
const handleLogin = () => {
  const username = formData.get("username");
  const password = formData.get("password");
console.log(username,password);

};

return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
    <form 
    action={handleLogin} 
     className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl space-y-6">
      <h2 className="text-3xl font-bold text-center text-gray-800"> 
        Login Form by REACT19
        </h2>

      
      <input
        type="text"
        name="username"
        placeholder="Enter Username"
        className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
      />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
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
export default Login19;
