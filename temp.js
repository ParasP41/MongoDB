db.createCollection("NonFiction", {
    validator: {
        $jsonSchema: {
            required: ['name', 'price'],
            properties: {
                name: {
                    bsonType: "string",
                    description: 'must be a string and required'
                },
                Price: {
                    bsonType: "number",
                    description: 'must be a number and required'
                },
            }
        }
    },
    ValidationAction: "error"
})


db.runCommand({
    collMod: "NonFiction",
    validator: {
        $jsonSchema: {
            required: ['name', 'price', 'author'],
            properties: {
                name: {
                    bsonType: "string",
                    description: 'must be a string and required'
                },
                Price: {
                    bsonType: "number",
                    description: 'must be a number and required'
                },
                Price: {
                    bsonType: "array",
                    description: 'must be a array and required',
                    items: {
                        bsonType: 'object',
                        required: ['name', 'email'],
                        properties:{
                            name:{ 
                                bsonType:'string'
                            },
                            email:{
                                bsonType:'string'
                            }
                        }
                    }
                },
            }
        }
    },
    ValidationAction: "error"
})


