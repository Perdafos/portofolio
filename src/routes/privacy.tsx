import Layout from "@/layouts/layout"
import { motion } from "framer-motion"

const Privacy = () => {
    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="container mx-auto px-4 py-8 max-w-4xl"
            >
                <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Privacy Policy</h1>
                
                <div className="space-y-8 text-gray-700 dark:text-gray-300">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">1. Introduction</h2>
                        <p className="mb-4">
                            Welcome to our Privacy Policy. Your privacy is critically important to us. This Privacy Policy document contains types of information that is collected and recorded by our website and how we use it.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">2. Information We Collect</h2>
                        <p className="mb-4">
                            We only collect information that you voluntarily provide to us through:
                        </p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>Contact forms</li>
                            <li>Email communications</li>
                            <li>Website usage data</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">3. How We Use Your Information</h2>
                        <p className="mb-4">
                            The information we collect is used for:
                        </p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>Improving our website experience</li>
                            <li>Responding to your inquiries</li>
                            <li>Sending periodic emails (if you've opted in)</li>
                            <li>Analyzing website performance and usage patterns</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">4. Data Protection</h2>
                        <p className="mb-4">
                            We implement a variety of security measures to maintain the safety of your personal information. Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">5. Cookies Policy</h2>
                        <p className="mb-4">
                            We use cookies to enhance your experience on our website. Cookies are small files that a site or its service provider transfers to your computer's hard drive through your Web browser that enables the site's or service provider's systems to recognize your browser and capture and remember certain information.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">6. Third-Party Disclosure</h2>
                        <p className="mb-4">
                            We do not sell, trade, or otherwise transfer your personally identifiable information to third parties. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you, as long as these parties agree to keep this information confidential.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">7. Contact Information</h2>
                        <p className="mb-4">
                            If you have any questions about this Privacy Policy, please contact us at:
                        </p>
                        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                            <p>Email: yogatamadafa9@gmail.com</p>
                            <p>Website: www.dafa.scholair.my.id</p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">8. Updates to This Policy</h2>
                        <p className="mb-4">
                            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. Changes will be effective immediately upon posting.
                        </p>
                        <p className="text-sm text-gray-500">
                            Last updated: {new Date().toLocaleDateString()}
                        </p>
                    </section>
                </div>
            </motion.div>
        </Layout>
    )
}

export default Privacy