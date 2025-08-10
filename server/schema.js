const typeDefs = `#graphql
  type Game {
    id: ID!
    title: String!
    platform: [String!]! 
    # بالا آرایه ای از پلتفرم ها به صورت رشته ای را برمی گرداند
    reviews:[Review!]
    # ارتباط از طریق کد بالا برقرار می شود که هر بازی چندین نقد دارد و رابطه آن یک به چند است
  }
  type Review {
    id: ID!
    rating: Int!
    content: String!
    game:Game
    # در اینجا هم رابطه یک نقد با یک بازی رابطه یک به یک است
    author:Author
  }
  type Author {
    id: ID!
    name: String!
    verified: Boolean!
    reviews:[Review!]
  }
  type Query {
    games: [Game]
    game(id:ID!): Game
    reviews: [Review]
    review(id:ID!):Review
    authors: [Author]
    author(id:ID!): Author
  }
  type Mutation {
    addGame(game:AddGameInput!):Game
    updateGame(id:ID!,edits:EditGameInput!):Game
    deleteGame(id:ID!):[Game]
  }
  input AddGameInput {
    title:String!
    platform:[String!]!
  }
  input EditGameInput {
    title:String!
    platform:[String!]!
  }
`;

export default typeDefs;
