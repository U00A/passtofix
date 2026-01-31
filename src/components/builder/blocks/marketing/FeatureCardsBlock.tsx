"use client";

import React from 'react';
import { FeatureCards } from '@/components/shop/sections';
import { FeatureCardsProps } from '@/types/storefront';

const FeatureCardsBlock = ({ data }: { data: FeatureCardsProps }) => {
  return <FeatureCards {...data} />;
};

export default FeatureCardsBlock;
