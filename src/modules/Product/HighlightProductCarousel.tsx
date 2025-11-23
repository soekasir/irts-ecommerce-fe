// components/HighlightProductCarousel.tsx
import React, { Component } from "react";
import { Box, IconButton, Typography } from "@mui/material";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { observer } from "mobx-react";
import { Container as DI } from "typedi";
import HighlightProduct from "./HighlightProduct";
import { Product, ProductStore } from "./Product";

interface State {
  index: number; // posisi pertama dari 3 produk yang tampil
}

@observer
export class HighlightProductCarousel extends Component<{}, State> {
  private store = DI.get(ProductStore);

  state: State = {
    index: 0
  };

  next = () => {
    if (this.state.index < this.store.products.length - 3) {
      this.setState({ index: this.state.index + 1 });
    }
  };

  prev = () => {
    if (this.state.index > 0) {
      this.setState({ index: this.state.index - 1 });
    }
  };

  render() {
    const { products } = this.store;
    const { index } = this.state;

    const visibleProducts = products.slice(index, index + 2);

    return (
      <Box width="100%" mt={4}>
        <Typography variant="h6" fontWeight="bold" mb={2}>
          Produk Pilihan
        </Typography>

        <Box display="flex" alignItems="center">
          {/* Left Button */}
          <IconButton onClick={this.prev} disabled={index === 0}>
            <FaChevronLeft />
          </IconButton>

          {/* Product Carousel */}
          <Box
            display="flex"
            justifyContent={"space-evenly"}
            gap={1}
            sx={{ overflow: "hidden" }}
            flex={1}
            ml={-2}
          >
            {visibleProducts.map((p:Product) => (
              <Box key={p.id} width="44%" p={1}>
                <HighlightProduct
                  product={p}
                />
              </Box>
            ))}
          </Box>

          {/* Right Button */}
          <IconButton
            onClick={this.next}
            disabled={index >= products.length - 3}
          >
            <FaChevronRight />
          </IconButton>
        </Box>
      </Box>
    );
  }
}

export default HighlightProductCarousel;
