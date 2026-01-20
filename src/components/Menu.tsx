import { Component } from "react";
import { Button, Stack } from "@mui/material";
import { MenuType } from "../models/MenuType";

export interface MenuProps {
  activeMenu: MenuType;
  onMenuChange: (menu: MenuType) => void;
}

class Menu extends Component<MenuProps> {
  render() {
    const { activeMenu, onMenuChange } = this.props;

    return (
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <Button
          variant={activeMenu === "products" ? "contained" : "outlined"}
          onClick={() => onMenuChange("products")}
        >
          Products
        </Button>

        <Button
          variant={activeMenu === "users" ? "contained" : "outlined"}
          onClick={() => onMenuChange("users")}
        >
          Users
        </Button>
      </Stack>
    );
  }
}

export default Menu;
