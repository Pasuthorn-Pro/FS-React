import Contact from './assets/Contact';
import Counter from './assets/Counter';
import Hello from './assets/Hello';

function App() {
  const helloData = [
    { name: 'Pasuthorn', message: 'Hi there'},
    { name: 'Peter', message: 'Hello...'}
  ];

  return (
    <div className='App'>
      < Counter/>
      {helloData.map((data, index) =>(
        <Hello key={index} name={data.name} message={data.message }/>
      ))}

      <Contact email="pasuthorn1406@gmail.com" phone="0902491693"/>
    </div>
  );
}

export default App;