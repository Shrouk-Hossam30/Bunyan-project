import styeles from "./Sidebare.module.css";
function Sidebare() {
  const links = [
    { icon: "fa-chart-column", title: "Status" },
    { icon: "fa-users", title: "Users managment" },
    { icon: "fa-building", title: "Project managment" },
    { icon: "fa-building", title: "Developers managment" },
    { icon: "fa-globe", title: "CMS" },
    { icon: "fa-message", title: "Live Chat" },
  ];
  console.log(styeles);
  return (
    <>
      <aside className={`${styeles.sidebare} min-vh-100 py-4`}>
        <div className="fw-semibold px-3 mb-4 fs-4"> Dashbord</div>
        <nav>
          {links.map((item, index) => (
            <div className={`${styeles.navItem} d-flex align-items-center gap-2 px-3 py-3 `}
            key={index}>
              <i className={`fa-solid ${item.icon} fs-3`}></i>
              <span className="{styles.title">{item.title}</span>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
export default Sidebare;
