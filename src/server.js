import express from 'express'
import AsyncExitHook from 'async-exit-hook'
import { CONNECT_DB, GET_DB, CLOSE_DB } from './config/mongodb'
import { env } from './config/environment'
import { APIs_V1 } from '~/routes/v1/index'
import { errorHandlingMiddleware } from './middlewares/errorHandlingMiddleware'
import cors from 'cors'
import { corsOptions } from './config/cors'
import cookieParser from 'cookie-parser'

const START_SEVER = () => {
  const app = express()
  app.use((req,res,next)=> {
    res.set('Cache-Control','no-store')
    next()
  })
  app.use(cookieParser())
  app.use(cors(corsOptions))
  app.use(express.json())
  app.use('/v1', APIs_V1)
  app.use(errorHandlingMiddleware)

  const hostname = 'localhost'
  const port = 8017

  app.get('/', async (req, res) => {
    // Test Absolute import mapOrder
    console.log(await GET_DB().listCollections().toArray());

    res.end('<h1>Hello World! zxc</h1><hr>')
  })

  if (env.BUILD_MODE === 'production') {
    app.listen(process.env.PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Hello, I am running production at ${process.env.PORT}`)
    })
  } else {
    app.listen(port, hostname, () => {
      // eslint-disable-next-line no-console
      console.log(`Hello, I am running at http://${env.APP_HOST}:${env.APP_PORT}`)
    })
  }

  // // Bắt sự kiện khi bạn nhấn Ctrl + C
  // process.on('SIGINT', async () => {
  //   console.log('--- Đang bắt đầu thoát ứng dụng ---');

  //   // Bạn có thể thực hiện đóng DB ở đây (nếu có hàm)
  //   await CLOSE_DB(); 

  //   console.log('Exitapp');
  //   process.exit(0); // Thoát chương trình thành công
  // });

  AsyncExitHook(() => {
    console.log('Exitapp: Đang đóng các kết nối...');
    CLOSE_DB();
    console.log('Đã đóng kết nối MongoDB. Tạm biệt!');
  })
}


(async () => {
  try {
    console.log('1. Connecting to MongoDB Cloud Atlas...');
    await CONNECT_DB();
    console.log('2. Connected to MongoDB Cloud Atlas!');


    START_SEVER();
  } catch (error) {
    console.error('Failed to start application:', error);
    process.exit(1); // Exit with failure code
  }
})();

// CONNECT_DB()
//   .then(() => console.log('connected'))
//   .then(() => START_SEVER())
//   .catch(error => {
//     error(error)
//     process.exit(0)
//   })

