import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import typeDefs from "./schema.js";
import db from "./_db.js";

const resolvers = {
  Query: {
    games() {
      return db.games;
    },
    game(_, args) {
      return db.games.find((game) => game.id === args.id);
    },
    authors() {
      return db.authors;
    },
    author(_, args) {
      return db.authors.find((author) => author.id === args.id);
    },
    reviews() {
      return db.reviews;
    },
    review(_, args) {
      return db.reviews.find((review) => review.id === args.id);
    },
    // review(parent,args,context){ تابع پرنت به اطلاعات والد که ریزالور است اشاره می کند
    // که بعدا در خصوص داده های رابطه ای و کوئری های تو در تو استفاده می کنیم
    // که اگر نخواهیم استفاده کنیم فعلا از زیرخطی به جای آن استفاده می کنیم
    //  که یعنی از آن صرف نطر کرده ایم
    // آرگ.مان دوم برای ورودی های ما است
    // آرگومان سوم برای ارسال اطلاعات اضافی از جمله آوتنتیکیشن و غیره که فعلا استفاده نمی کنیم
  },
  Game: {
    reviews(parent) {
      // از آرگومان استفاده نمی کنیم و گفتیم برای ارتباط دیتاها از پرنت استفاده می کنیم
      return db.reviews.filter((r) => r.game_id === parent.id);
      // دو نکته اولی چون هر بازی چندین نقد دارد پس باید از فیلتر استفاده کنیم مه فایند
      // دوم اسم فیلد کلید خارجی که ارتباط را برقرار می کند باید ببینیم در فایل یا دیتابیس چیست و اسم آن را دقیقا اینجا بنویسیم
    },
  },
  Author: {
    reviews(parent) {
      // از آرگومان استفاده نمی کنیم و گفتیم برای ارتباط دیتاها از پرنت استفاده می کنیم
      return db.reviews.filter((r) => r.author_id === parent.id);
      // دو نکته اولی چون هر بازی چندین نقد دارد پس باید از فیلتر استفاده کنیم مه فایند
      // دوم اسم فیلد کلید خارجی که ارتباط را برقرار می کند باید ببینیم در فایل یا دیتابیس چیست و اسم آن را دقیقا اینجا بنویسیم
    },
  },
  Review: {
    author(parent) {
      return db.authors.find((a) => a.id === parent.id);
    },
    game(parent) {
      return db.games.find((g) => g.id === parent.id);
    },
  },
  Mutation: {
    deleteGame(_, args) {
      db.games = db.games.filter((g) => g.id !== args.id);

      return db.games;
    },
    addGame(_, args) {
      //   const { title, platform } = args.game;
      //   const game = {
      //     id: Math.floor(Math.random() * 10000).toString(),
      //     title,
      //     platform
      //   };
      //   db.games.push(game);
      //   return game;

      const game = {
        ...args.game,
        id: Math.floor(Math.random() * 10000).toString(),
      };
      db.games.push(game);
      return game;
    },
    updateGame(_, args) {
      db.games = db.games.map((g) => {
        if (g.id === args.id) {
          return { ...g, ...args.edits };
        }
        return g;
      });
      return db.games.find((g) => g.id === args.id);
    },
  },
};
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4001 },
});

console.log("Serever is ready as port : ", 4001);
