import Badge from './components/Badge';
import Badege from './components/Badge';

function App(){
  return (
    <div style={{padding : '20px'}}>
      <h1>Reusable Component of Badge</h1>
      <Badge label = "Course" value= "React"></Badge>
      <Badge label = "Week" value= "1"></Badge>
      <Badge label = "Topic" value= "Using Props"></Badge>
      <Badge label = "Level" value= "Beginner"></Badge>


    </div>
  )
}
export default App