import { useState, useEffect } from 'react';
import coursesData from '../assets/courses.json';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const [courses] = useState(coursesData);

    return (
        <div className="min-h-screen bg-black">
        <nav className='text-white  '>
        <Link className='hover:text-gray-300' to={'/'}>Home Page</Link> | {" "}
        <Link className='hover:text-gray-300' to={'/signup'}>Signup Page</Link> | {" "}
        <Link className='hover:text-gray-300' to={'/signin'}>Signin Page</Link> 
        </nav>
            {/* Hero Section */}
            <div className="text-center py-12 px-4">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 hover:text-blue-800">
                    Learn & Grow

                </h1>
                <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
                    Discover amazing courses from expert instructors. Start your journey to mastery today.
                </p>
            </div>
            
            {/* Courses Grid */}
            <div className="max-w-7xl mx-auto px-4 pb-12">
                <h2 className="text-3xl font-bold text-white text-center mb-8">
                    Featured Courses
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {courses.map((course) => (
                        <div 
                            key={course.id}
                            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 hover:transform hover:scale-105 cursor-pointer"
                        >
                            {/* Course Image */}
                            <div className="relative">
                                <img 
                                    src={course.image} 
                                    alt={course.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                                    ${course.price}
                                </div>
                            </div>

                            {/* Course Info */}
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                                    {course.title}
                                </h3>
                                
                                <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                                    {course.description}
                                </p>

                                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                                    <span>By {course.creator}</span>
                                    <div className="flex items-center">
                                        <span className="text-yellow-500">★</span>
                                        <span className="ml-1">{course.rating}</span>
                                    </div>
                                </div>

                                <div className="text-sm text-gray-500 mb-4">
                                    {course.students.toLocaleString()} students
                                </div>

                                {/* Enroll Button */}
                                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition-colors duration-200">
                                    Enroll Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;