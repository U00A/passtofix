"use client";

import React from 'react';
import { ProductGrid } from '@/components/shop/sections';
import { ProductGridProps } from '@/types/storefront';

const ProductGridBlock = ({ data }: { data: ProductGridProps }) => {
  return <ProductGrid {...data} />;
};

export default ProductGridBlock;
