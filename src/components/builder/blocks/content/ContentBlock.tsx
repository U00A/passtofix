"use client";

import React from 'react';
import { ContentBlock } from '@/components/shop/sections';
import { ContentBlockProps } from '@/types/storefront';

const ContentBlockWrapper = ({ data }: { data: ContentBlockProps }) => {
  return <ContentBlock {...data} />;
};

export default ContentBlockWrapper;
