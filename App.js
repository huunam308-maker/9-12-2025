import './App.css';

function App() {
  function App() {
  const user = {
    name: 'Nguyen Huu Nam',
    age: 17,
    job: 'Student',
    hobby: 'Listen to music, play chess'
  };

  return (
    <div>
      <h1>{`Thông tin cá nhân`}</h1>
      <p>Tên: {user.name}</p>
      <p>Tuổi: {user.age}</p>
      <p>Nghề nghiệp: {user.job}</p>
      <p>Sở thích: {user.hobby}</p>
    </div>
  );
}

}

export default App;
