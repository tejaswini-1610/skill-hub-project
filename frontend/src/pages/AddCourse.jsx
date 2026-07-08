import { useState } from "react";

import API from "../api/courseApi";

import { toast } from "react-toastify";

function AddCourse() {

  const [course, setCourse] =
    useState({
      title: "",
      category: "",
      level: "",
      price: "",
      description: ""
    });

  async function handleSubmit(e) {

    e.preventDefault();

    if (
      !course.title ||
      !course.category ||
      !course.level ||
      !course.price ||
      !course.description
    ) {

      toast.error(
        "All Fields Required"
      );

      return;
    }

    try {

      await API.post(
        "/courses",
        {
          ...course,
          price: Number(course.price)
        }
      );

      toast.success(
        "Course Added Successfully"
      );

      setCourse({
        title: "",
        category: "",
        level: "",
        price: "",
        description: ""
      });

    }

    catch (error) {

      toast.error(
        "Failed To Add Course"
      );

    }

  }

  return (

    <div className="page-container">

      <h1>Add Course</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Course Title"
          value={course.title}
          onChange={(e) =>
            setCourse({
              ...course,
              title: e.target.value
            })
          }
        />

        <br /><br />

        <input
          type="text"
          placeholder="Category"
          value={course.category}
          onChange={(e) =>
            setCourse({
              ...course,
              category: e.target.value
            })
          }
        />

        <br /><br />

        <input
          type="text"
          placeholder="Level"
          value={course.level}
          onChange={(e) =>
            setCourse({
              ...course,
              level: e.target.value
            })
          }
        />

        <br /><br />

        <input
          type="number"
          placeholder="Price"
          value={course.price}
          onChange={(e) =>
            setCourse({
              ...course,
              price: e.target.value
            })
          }
        />

        <br /><br />

        <textarea
          rows="4"
          placeholder="Description"
          value={course.description}
          onChange={(e) =>
            setCourse({
              ...course,
              description: e.target.value
            })
          }
        />

        <br /><br />

        <button type="submit">
          Add Course
        </button>

      </form>

    </div>

  );
}

export default AddCourse;
