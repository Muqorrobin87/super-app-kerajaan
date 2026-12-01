import { Config } from '@remotion/cli/config';

// Menggunakan swangle agar rendering WebGL 3D berjalan stabil di laptop maupun server tanpa GPU khusus
Config.setChromiumOpenGlRenderer('swangle');
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
