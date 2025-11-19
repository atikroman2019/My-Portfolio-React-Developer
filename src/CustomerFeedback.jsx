import React, { useState, useEffect, useRef } from 'react';

const CustomerFeedback = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const testimonials = [
        {
            id: 1,
            name: "Robert E. Wolf",
            position: "Director, Techso",
            text: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format"
        },
        {
            id: 2,
            name: "Sarah M. Johnson",
            position: "Product Manager, InnovateCo",
            text: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
            avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face&auto=format"
        },
        {
            id: 3,
            name: "John K. Meraz",
            position: "CTO, Xyz Group",
            text: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format"
        },
        {
            id: 4,
            name: "Lisa Chen",
            position: "Marketing Director, GrowthLabs",
            text: "Outstanding results and seamless collaboration. The team delivered exactly what we needed on time and within budget.",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format"
        },
        {
            id: 5,
            name: "Michael Rodriguez",
            position: "CEO, TechVision",
            text: "Exceptional quality and professionalism. They transformed our vision into reality with incredible attention to detail.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format"
        },
        {
            id: 6,
            name: "Emily Parker",
            position: "Design Lead, CreativeMinds",
            text: "The creativity and technical expertise displayed by the team was remarkable. They delivered beyond our expectations.",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face&auto=format"
        },
        {
            id: 7,
            name: "David Kim",
            position: "Founder, StartupHub",
            text: "Incredible support throughout our journey. The team's dedication and expertise were invaluable to our success.",
            avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face&auto=format"
        },
        {
            id: 8,
            name: "Maria Gonzalez",
            position: "Operations Manager, ScaleFast",
            text: "Professional, reliable, and delivered exceptional results. Highly recommended for any business looking to grow.",
            avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face&auto=format"
        },
    {
            id: 9,
            name: "Emily Parker",
            position: "Design Lead, CreativeMinds",
            text: "The creativity and technical expertise displayed by the team was remarkable. They delivered beyond our expectations.",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face&auto=format"
        }
    ];

    // Calculate total slides based on 3 cards per slide
    const cardsPerSlide = 3;
    const totalSlides = Math.ceil(testimonials.length / cardsPerSlide);

    // Get current slide testimonials
    const getCurrentSlideTestimonials = () => {
        const startIndex = currentSlide * cardsPerSlide;
        return testimonials.slice(startIndex, startIndex + cardsPerSlide);
    };

    // Intersection Observer for scroll animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    // Auto-slide functionality
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
        }, 5000);

        return () => clearInterval(timer);
    }, [totalSlides]);

    const goToSlide = (slideIndex) => {
        setCurrentSlide(slideIndex);
    };

    return (
        <section
            ref={sectionRef}
            className="py-16 mt-20  px-4 sm:px-6 lg:px-8 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className={`text-center mb-16 transition-all duration-1000 ${isVisible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-10'
                    }`}>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                        What Our Clients Say
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto mb-6 rounded-full"></div>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Discover why businesses trust us with their projects and see what they have to say about their experience.
                    </p>
                </div>

                {/* Slider Container */}
                <div className=" relative ">
                    {/* Slides */}
                    <div className="overflow-hidden ">
                        <div
                            className="flex  transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                                <div
                                    key={slideIndex}
                                    className="w-full flex-shrink-0"
                                >
                                    <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4">
                                        {getCurrentSlideTestimonials().map((testimonial, cardIndex) => (
                                            <div
                                                key={testimonial.id}
                                                className={`bg-[#FFF7F1] rounded-2xl shadow-lg p-6 transition-all duration-700 transform hover:bg-orange-200  hover:scale-105 hover:shadow-xl border border-orange-50 ${isVisible
                                                        ? 'opacity-100 translate-y-0'
                                                        : 'opacity-0 translate-y-20'
                                                    }`}
                                                style={{
                                                    transitionDelay: `${cardIndex * 150}ms`
                                                }}
                                            >
                                                {/* Background Decoration */}
                                                <div className=" absolute top-0 right-0 w-20 h-20  rounded-tr-2xl rounded-bl-2xl"></div>

                                                {/* Content */}
                                                <div className=" relative z-10">
                                                    {/* Text */}
                                                    <p className="text-gray-700 leading-relaxed mb-6 text-base lg:text-lg">
                                                        "{testimonial.text}"
                                                    </p>

                                                    {/* Divider */}
                                                    <div className="w-full h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 mb-6 rounded-full"></div>

                                                    {/* Author Info */}
                                                    <div className="flex items-center space-x-4">
                                                        {/* Avatar */}
                                                        <div className="relative">
                                                            <img
                                                                src={testimonial.avatar}
                                                                alt={testimonial.name}
                                                                className="w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover border-2 border-orange-200 shadow-md"
                                                            />
                                                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
                                                        </div>

                                                        <div>
                                                            <h3 className="font-bold text-gray-800 text-base lg:text-lg">
                                                                {testimonial.name}
                                                            </h3>
                                                            <p className="text-gray-600 text-sm lg:text-base">
                                                                {testimonial.position}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Hover Effect Border */}
                                                <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-orange-500 to-orange-600 opacity-0 hover:opacity-5 transition-opacity duration-300 pointer-events-none"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex justify-center space-x-3 mt-12">
                        {Array.from({ length: totalSlides }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-4 h-4 rounded-full transition-all duration-300 ${index === currentSlide
                                        ? 'bg-orange-500 scale-125'
                                        : 'bg-orange-200 hover:bg-orange-300'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CustomerFeedback;