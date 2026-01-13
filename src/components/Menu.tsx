import * as React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Toolbar,
  withStyles,
} from "@material-ui/core";
import InboxIcon from "@material-ui/icons/Inbox";
import PersonIcon from "@material-ui/icons/Person";

interface Props {
  active: "products" | "users";
  onChange: (menu: "products" | "users") => void;
  classes: any;
}

const drawerWidth = 240;

const styles = {
  activeItem: {
    backgroundColor: "#f0f0f0", // highlight color
  },
};

const Menu: React.FC<Props> = ({ active, onChange, classes }) => {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      style={{ width: drawerWidth }}
      PaperProps={{ style: { width: drawerWidth } }}
    >
      <Toolbar>
        <Typography variant="title">Department Store</Typography>
      </Toolbar>

      <List>
        <ListItem
          button
          onClick={() => onChange("products")}
          className={active === "products" ? classes.activeItem : ""}
        >
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="Products" />
        </ListItem>

        <ListItem
          button
          onClick={() => onChange("users")}
          className={active === "users" ? classes.activeItem : ""}
        >
          <ListItemIcon>
            <PersonIcon />
          </ListItemIcon>
          <ListItemText primary="Users" />
        </ListItem>
      </List>
    </Drawer>
  );
};

 export default withStyles(styles)(Menu);


// import React, { Component } from "react";

// interface Props {
//   active: "products" | "users";
//   onChange: (menu: "products" | "users") => void;
// }

// class Menu extends Component<Props> {
//   render() {
//     const { active, onChange } = this.props;

//     return (
//       <aside className="sidebar">
//         <h2 className="logo">Department Store</h2>

//         <button
//           className={active === "products" ? "active" : ""}
//           onClick={() => onChange("products")}
//         >
//           📦 Products
//         </button>

//         <button
//           className={active === "users" ? "active" : ""}
//           onClick={() => onChange("users")}
//         >
//           👤 Users
//         </button>
//       </aside>
//     );
//   }
// }

// export default Menu;
