"use client";

import React from 'react';
import { Testimonials } from '@/components/shop/sections';
import { TestimonialsProps } from '@/types/storefront';

const TestimonialsBlock = ({ data }: { data: TestimonialsProps }) => {
  return <Testimonials {...data} />;
};

export default TestimonialsBlock;
