import Layout from "@/layouts/layout";
import { motion } from "framer-motion";

const Terms = () => {
    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="container mx-auto px-4 py-8 max-w-4xl"
            >
                <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Terms and Conditions</h1>
                
                <div className="space-y-8 text-gray-700 dark:text-gray-300">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">1. Agreement to Terms</h2>
                        <p className="mb-4">
                            By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this website.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">2. Intellectual Property Rights</h2>
                        <p className="mb-4">
                            Unless otherwise stated, we own the intellectual property rights for all material on this website. All intellectual property rights are reserved. You may access this material for your own personal use subjected to restrictions set in these terms and conditions.
                        </p>
                        <p className="mb-4">You must not:</p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>Republish material from this website</li>
                            <li>Sell, rent, or sub-license material from this website</li>
                            <li>Reproduce, duplicate or copy material from this website</li>
                            <li>Redistribute content from this website</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">3. User Content</h2>
                        <p className="mb-4">
                            In these terms and conditions, "User Content" means material (including without limitation text, images, audio material, video material, and audio-visual material) that you submit to this website, for whatever purpose.
                        </p>
                        <p className="mb-4">
                            You grant us a worldwide, irrevocable, non-exclusive, royalty-free license to use, reproduce, adapt, publish, translate and distribute your User Content in any existing or future media.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">4. Acceptable Use</h2>
                        <p className="mb-4">You must not use this website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website.</p>
                        <p className="mb-4">You must not use this website:</p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>In any way that is unlawful, illegal, fraudulent, or harmful</li>
                            <li>In connection with any unlawful, illegal, fraudulent, or harmful purpose or activity</li>
                            <li>To engage in any data mining, data harvesting, data extracting or any other similar activity</li>
                            <li>To transmit any unsolicited or unauthorized advertising or promotional material</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">5. Limitation of Liability</h2>
                        <p className="mb-4">
                            We will not be liable to you in relation to the contents of, or use of, or otherwise in connection with, this website:
                        </p>
                        <ul className="list-disc pl-6 mb-4">
                            <li>For any indirect, special, or consequential loss</li>
                            <li>For any business losses, loss of revenue, income, profits, or anticipated savings</li>
                            <li>For any loss of data, database, or software</li>
                            <li>For any loss or damage which was not reasonably foreseeable</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">6. Indemnification</h2>
                        <p className="mb-4">
                            You hereby indemnify us and undertake to keep us indemnified against any losses, damages, costs, liabilities, and expenses incurred or suffered by us arising out of any breach by you of any provision of these terms and conditions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">7. Breaches of Terms</h2>
                        <p className="mb-4">
                            Without prejudice to our other rights under these terms and conditions, if you breach these terms and conditions in any way, we may take such action as we deem appropriate to deal with the breach, including suspending your access to the website, prohibiting you from accessing the website, and/or taking legal action against you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">8. Modification of Terms</h2>
                        <p className="mb-4">
                            We reserve the right to modify these terms and conditions at any time. We do so by posting a new version on this website. You should check this page occasionally to ensure you are familiar with any changes.
                        </p>
                        <p className="text-sm text-gray-500">
                            Last updated: {new Date().toLocaleDateString()}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">9. Contact Information</h2>
                        <p className="mb-4">
                            If you have any questions about these Terms and Conditions, please contact us at:
                        </p>
                        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                            <p>Email: yogatamadafa9@gmail.com</p>
                            <p>Website: www.dafa.scholair.my.id</p>
                        </div>
                    </section>
                </div>
            </motion.div>
        </Layout>
    );
}

export default Terms;