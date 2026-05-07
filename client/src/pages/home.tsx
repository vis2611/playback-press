import { Link } from 'react-router-dom';
import { AuthHeader } from '../components/AuthWrapper';
import { SignedOut, SignUpButton } from '@clerk/clerk-react';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <AuthHeader />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Watch the Code<br />
            <span className="text-blue-600">Come to Life</span>
          </h1>
          
          <p className="text-2xl text-gray-600 mb-4 font-medium">
            It's Like Pairing with an Expert
          </p>
          
          <p className="text-lg text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Every program has a story. Code playbacks let you relive how it was built, 
            step by step, with the author as your guide.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/browse" className="btn-primary px-8 py-4 text-lg font-semibold">
              Start Learning
            </Link>
            <SignedOut>
                <SignUpButton mode="modal">
                    <button className="btn-secondary px-8 py-4 text-lg font-semibold hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                        Sign Up Free
                    </button>
                </SignUpButton>
            </SignedOut>
          </div>
        </div>
      </section>

      {/* How It Works Section */}

    <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-10">

                {/* Feature 1 */}
                <div className="flex flex-col text-center p-8 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 min-h-[420px]">
                    
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                        Watch the Code Evolve
                    </h3>

                    <p className="text-gray-600 leading-relaxed flex-grow">
                        See the code develop in the order that it was written, step by step.
                    </p>

                    <Link to="https://www.youtube.com/watch?v=uYbHqCNjVDM&feature=youtu.be" target='_blank' className="inline-flex items-center justify-center mt-6 px-4 py-2 text-sm border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition cursor-pointer">
                        Learn how to view a playback
                    </Link>
                </div>

                {/* Feature 2 */}
                <div className="flex flex-col text-center p-8 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-purple-200 transition-all duration-300 min-h-[420px]">
                    
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                    </svg>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                        Learn the Why
                    </h3>

                    <p className="text-gray-600 leading-relaxed flex-grow">
                        Each comment explains the author's thought process with code
                        highlights and whiteboard-style pictures.
                    </p>

                    <Link to="/example" target='_blank' className="inline-flex items-center justify-center mt-6 px-4 py-2 text-sm border border-purple-600 text-purple-600 rounded-md hover:bg-purple-50 transition cursor-pointer">
                        View an example
                    </Link>
                </div>

                {/* Feature 3 */}
                <div className="flex flex-col text-center p-8 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-green-200 transition-all duration-300 min-h-[420px]">
                    
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                    </svg>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                        Ask the AI Tutor
                    </h3>

                    <p className="text-gray-600 leading-relaxed flex-grow">
                        An AI tutor answers your questions and tests your knowledge.
                    </p>

                    <Link to="https://www.youtube.com/watch?v=WAPql5KZFR4&feature=youtu.be" target='_blank' className="inline-flex items-center justify-center mt-6 px-4 py-2 text-sm border border-green-600 text-green-600 rounded-md hover:bg-green-50 transition cursor-pointer">
                        See the AI tutor in action
                    </Link>
                </div>
            </div>
        </div>
    </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            What Learners Say
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                text: "Having the blend of high-level 'what is this and what is it for' and low-level 'how do I use this' in the same resource made the playbacks an invaluable resource.",
                author: "Anonymous Student"
              },
              {
                text: "To say they were helpful would be an understatement. They were so helpful in seeing the structure of the patterns discussed.",
                author: "Anonymous Student"
              },
              {
                text: "The playbacks struck a very good balance between talking about a topic and showing how to do something.",
                author: "Anonymous Student"
              },
              {
                text: "I liked being able to easily jump to any part in the coding process and see an explanation of what was going on and why.",
                author: "Anonymous Student"
              },
              {
                text: "I think the playbacks perform a similar function to video tutorials, but work much better because they allow the user to go through the code at their own pace.",
                author: "Anonymous Student"
              },
              {
                text: "I found the playbacks useful to show examples of the concepts, not just how to do it but to learn more about how it can be applied.",
                author: "Anonymous Student"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <p className="text-sm font-semibold text-gray-900">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Learning?</h2>
          <p className="text-xl mb-10 opacity-90 leading-relaxed">
            Whether you're a beginner looking to learn new skills or an experienced developer 
            seeking deeper insights, code playbacks offer a window into the minds of fellow programmers.
          </p>
          <Link to="/browse" className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
            Take a Look at Our Books!
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-6 text-sm">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/browse" className="hover:text-white transition-colors">Books</Link>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <p className="text-sm">© 2026 PlaybackPress. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};