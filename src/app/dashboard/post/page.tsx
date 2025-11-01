export default async function Post() {
  const response = await fetch("http://localhost:3000/api/users");
  const data = await response.json();

  return (
    <div>
      <h1>Post</h1>
      <p>{data.message}</p>
    </div>
  );
}
