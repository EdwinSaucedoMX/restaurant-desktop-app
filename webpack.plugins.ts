import { tanstackRouter } from '@tanstack/router-plugin/webpack';
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin';

export const plugins = [
  new ForkTsCheckerWebpackPlugin({
    logger: 'webpack-infrastructure',
  }),
  tanstackRouter({
    target: 'react',
    autoCodeSplitting: true,
  }),
  
];
