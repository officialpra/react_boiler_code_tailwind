function Contact() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Contact</h1>
      <input 
        type="text" 
        placeholder="Enter name"
        className="border p-2 mt-4 block"
      />
      <button className="bg-black text-white px-4 py-2 mt-3">
        Submit
      </button>
    </div>
  );
}
export default Contact;
