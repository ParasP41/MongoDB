# Aggregation
Aggregation --> It group the data from the multiple document into the single document based on the specific expressions

---

# Aggregation Pipeline
Aggregation Pipeline -->The aggregation process in MongoDB consists of several stages, each stage transforming the data in some way.
The output of one stage is fed as the input to the next stage, and so on, until the final stage produces the desired result.
MongoDB provides several built-in aggregation pipeline stages to perform various operations on the data, such as $group, $sum, $avg, $min, $max, etc.

---

# Major Aggregate Query
```js
db.collection.aggregate(pipeline,options)
```

---

# Operators
- $Match --> It works like a filter (same as find() query).  
- $Group --> It is used to group documents by a specific field (or fields).  
- $addToSet --> It will remove the duplicate while adding the values  
- $filter --> It is used to filter array elements based on a condition.  

```js
{
  $project: {
    <field>: {
      $filter: {
        input: "<arrayField>",   // array to filter
        as: "item",              // variable name for each element
        cond: { <expression> }   // condition to apply
      }
    }
  }
}
```

- $bucket --> It’s used to group documents into ranges  

```js
{
  $bucket: {
    groupBy: <expression>,   // field or computed value
    boundaries: [ <lower1>, <lower2>, ... <upperN> ],  // must cover full range
    default: <value>,        // optional: where docs outside boundaries go
    output: { <field>: { <accumulator> } } // optional
  }
}
```

- $lookup --> It allows you to combine documents from two collections based on a matching field.  

```js
{
  $lookup: {
    from: "<foreignCollection>",   // collection to join with
    localField: "<field_in_current_collection>",
    foreignField: "<field_in_foreign_collection>",
    as: "<output_array_field>"
  }
}
```

- $project --> It is used to select specific fields, rename fields, or create new computed fields in the output documents.  

```js
{
  $project: {
    field1: 1,   // include
    field2: 1,   // include
    field3: 0,   // exclude
    newField: <expression> // computed field
  }
}
```

---

# EX:

```js
db.students.aggregate([{ $match: { field: value } }])
db.students.aggregate([{$group:{_id:"$student_age"}}])
db.students.aggregate([{$group:{_id:"$student_age",names:{$push:"$name"}}}]) --> It will give you the names of the grouped elements
db.students.aggregate([{$group:{_id:"$student_age",names:{$push:"$$ROOt"}}}]) --> It Will give you the group of all the documents
db.students.aggregate([{$match:{gender:'male'}},{$group:{_id:"$student_age",names:{$push:"$name"}}}]) --> This is perfect example of aggregation pipeline where we first match and then group
db.students.aggregate([{$group:{_id:null,names:{$addtoset:"$name"}}}]) --> It will give you the non duplicates hoobies of the all documents.
db.students.aggregate([{$group:{_id:null,avg:{$filter:{input:"$scores",as:"score",cond:{$gt:["$age",20]}}}}}])  
db.students.aggregate([{$bucket: {groupBy: "$age",boundaries: [ 0, 18, 30, 40 ],default: "Other",output: {count: { $sum: 1 },names: { $push: "$name" }}}}])
```

```js
students
{ _id: 1, name: "Alice", classId: 101 }
{ _id: 2, name: "Bob", classId: 102 }

classes
{ _id: 101, subject: "Math" }
{ _id: 102, subject: "Science" }

db.students.aggregate([
  {
    $lookup: {
      from: "classes",          // foreign collection
      localField: "classId",    // students.classId
      foreignField: "_id",      // classes._id
      as: "classDetails"        // output field
    }
  }
])
```

```js
[
  {
    _id: 1,
    name: "Alice",
    classId: 101,
    classDetails: [ { _id: 101, subject: "Math" } ]
  },
  {
    _id: 2,
    name: "Bob",
    classId: 102,
    classDetails: [ { _id: 102, subject: "Science" } ]
  }
]
```

```js
db.students.aggregate([{$project: { name: 1, age: 1, _id: 0 } }]) --> Only return the name and age of the document
```
