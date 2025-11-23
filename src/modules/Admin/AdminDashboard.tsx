import React from "react";
import { Container, Tabs, Tab, Box } from "@mui/material";
// import CustomerTable from "./CustomerTable";
import ProductTable from "../Product/ProductTable";
import CustomerTable from "./CustomerTable";

interface State {
  tab: number;
}

export default class AdminDashboard extends React.Component<{}, State> {
  state: State = { tab: 0 };

  handleTab = (e: any, v: number) => this.setState({ tab: v });

  render() {
    return (
      <Container sx={{ py: 4 }}>
        <h2>Admin Dashboard</h2>

        <Tabs value={this.state.tab} onChange={this.handleTab} sx={{ mb: 3 }}>
          <Tab label="Products" />
          <Tab label="Customers" />
        </Tabs>

        <Box hidden={this.state.tab !== 0}>
          <ProductTable />
        </Box>

        <Box hidden={this.state.tab !== 1}>
          <CustomerTable/>
        </Box>
      </Container>
    );
  }
}
