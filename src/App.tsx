import React, { Component } from "react";
import Menu from "./components/Menu";
import ProductList from "./components/ProductList";
import UserList from "./components/UserList";
import { Toolbar } from "@material-ui/core";

interface State {
  activeMenu: "products" | "users";
}

class App extends Component<{}, State> {
  state: State = { activeMenu: "products" };

  handleMenuChange = (menu: "products" | "users") => {
    this.setState({ activeMenu: menu });
  };

  renderContent() {
    return this.state.activeMenu === "products" ? <ProductList /> : <UserList />;
  }

  render() {
    return (
      <div style={{ display: "flex" }}>
        {/* Sidebar Drawer */}
        <Menu active={this.state.activeMenu} onChange={this.handleMenuChange} />

        {/* Main content */}
        <div style={{ flexGrow: 1, padding: 24 }}>
          <Toolbar /> {/* pushes content below the Drawer header */}
          <h1>{this.state.activeMenu === "products" ? "Products" : "Users"}</h1>
          {this.renderContent()}
        </div>
      </div>
    );
  }
}

 export default App;


// import React, { Component } from "react";
// import Menu from "./components/Menu";
// import ProductList from "./components/ProductList";
// import UserList from "./components/UserList";
// import "./App.css";

// interface State {
//   activeMenu: "products" | "users";
// }

// class App extends Component<{}, State> {
//   state: State = {
//     activeMenu: "products",
//   };

//   handleMenuChange = (menu: "products" | "users") => {
//     this.setState({ activeMenu: menu });
//   };

//   renderContent() {
//     if (this.state.activeMenu === "products") {
//       return <ProductList />;
//     }
//     return <UserList />;
//   }

//   render() {
//     return (
//       <div className="app-layout">
//         <Menu
//           active={this.state.activeMenu}
//           onChange={this.handleMenuChange}
//         />

//         <main className="main-content">
//           <h1 className="page-title">
//             {this.state.activeMenu === "products"
//               ? "Products"
//               : "Users"}
//           </h1>

//           {this.renderContent()}
//         </main>
//       </div>
//     );
//   }
// }

// export default App;
