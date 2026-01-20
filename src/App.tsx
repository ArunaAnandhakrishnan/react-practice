import { Component } from "react";
import Menu from "./components/Menu";
import ProductList from "./components/ProductList";
import UserList from "./components/UserList";
import { MenuType } from "./models/MenuType";

interface State {
  activeMenu: MenuType;
}

class App extends Component<{}, State> {
  state: State = {
    activeMenu: "products",
  };

  handleMenuChange = (menu: MenuType) => {
    this.setState({ activeMenu: menu });
  };

  render() {
    const { activeMenu } = this.state;

    return (
      <>
        <Menu
          activeMenu={activeMenu}
          onMenuChange={this.handleMenuChange}
        />

        {activeMenu === "products" && <ProductList />}
        {activeMenu === "users" && <UserList />}
      </>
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
