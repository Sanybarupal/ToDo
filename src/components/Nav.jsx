import './Nav.css'
export default function Nav(props) {
  return (
   
<nav class="navbar">
  <div class="nav-logo">
   {props.appName}
  </div>

  <ul class="nav-links" id="navLinks">
    <li><a href="#" class="active">Dashboard</a></li>
    <li><a href="#">My Tasks</a></li>
    <li><a href="#">Completed</a></li>
    <li><a href="#">Calendar</a></li>
  </ul>

  <div class="nav-right">
    <button class="add-btn">+ Add Task</button>
    <div class="profile">S</div>
    <button class="menu-btn" onclick="toggleMenu()">☰</button>
  </div>
</nav>

  )
}
