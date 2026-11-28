const Certifications = () => {
  const certifications = [
    {
      name: 'KCSA: Kubernetes and Cloud Native Security Associate',
      code: 'KCSA',
      provider: 'The Linux Foundation',
      issuedDate: 'Nov 3, 2026',
      expiryDate: 'Nov 2, 2028',
    },
    {
      name: 'KCNA: Kubernetes and Cloud Native Associate',
      code: 'KCNA',
      provider: 'The Linux Foundation',
      issuedDate: 'Oct 15, 2026',
      expiryDate: 'Oct 14, 2028',
    },
    {
      name: 'Microsoft Certified Azure DevOps Expert',
      code: 'AZ-400',
      provider: 'Microsoft',
      issuedDate: 'N/A',
      expiryDate: 'N/A',
    },
    {
      name: 'AWS Certified Cloud Practitioner',
      code: 'CLF-C01',
      provider: 'Amazon Web Services',
      issuedDate: 'Apr 5, 2024',
      expiryDate: 'May 5, 2027',
    },
    {
      name: 'AWS Certified Developer – Associate',
      code: 'DVA-C02',
      provider: 'Amazon Web Services',
      issuedDate: 'May 5, 2024',
      expiryDate: 'May 5, 2027',
    },
    {
      name: 'HashiCorp Certified: Terraform Associate',
      code: 'TA-003',
      provider: 'HashiCorp',
      issuedDate: 'May 20, 2024',
      expiryDate: 'May 20, 2026',
    },
    {
      name: 'IBM Certified Deployment Professional',
      code: 'IBM-DP',
      provider: 'IBM',
      issuedDate: 'Feb 17, 2023',
      expiryDate: 'N/A',
    },
    {
      name: 'IBM Certified Associate SRE - Cloud',
      code: 'IBM-SRE',
      provider: 'IBM',
      issuedDate: 'Mar 17, 2023',
      expiryDate: 'N/A',
    },
  ];

  const now = new Date();
  const isExpired = (date: string) => new Date(date) < now;

  // Mirrors kubectl's AGE column: hours, then days, then years and days
  const age = (date: string) => {
    const issued = new Date(date);
    if (isNaN(issued.getTime())) return '<unknown>';
    const hours = Math.floor((now.getTime() - issued.getTime()) / 3_600_000);
    const days = Math.floor(hours / 24);
    if (days < 2) return `${hours}h`;
    if (days < 730) return `${days}d`;
    const years = Math.floor(days / 365);
    return years < 8 ? `${years}y${days % 365}d` : `${years}y`;
  };

  const isoDate = (date: string) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const columns = ['NAME', 'CERTIFICATION', 'ISSUER', 'STATUS', 'AGE', 'EXPIRES'];

  return (
    <section id="certifications" className="py-24 px-6 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="section-header text-2xl font-bold">
          <span className="text-secondary">kubectl get</span> certifications
        </h2>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-dot terminal-dot-red" />
            <div className="terminal-dot terminal-dot-yellow" />
            <div className="terminal-dot terminal-dot-green" />
            <span className="ml-4 text-muted-foreground text-sm">kubectl — certifications</span>
          </div>

          <div className="p-4 md:p-6 font-mono text-xs md:text-sm">
            <p>
              <span className="text-muted-foreground">$ </span>
              <span className="text-secondary">kubectl get certifications -o wide</span>
            </p>

            <div className="mt-4 overflow-x-auto no-scrollbar">
              <table className="w-full whitespace-nowrap text-left">
                <thead>
                  <tr className="text-muted-foreground">
                    {columns.map((column) => (
                      <th key={column} scope="col" className="pb-2 pr-4 last:pr-0 font-normal">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {certifications.map((cert) => {
                    const expired = isExpired(cert.expiryDate);
                    return (
                      <tr key={cert.code} className="hover:bg-primary/5 transition-colors">
                        <td className="py-1 pr-4 text-primary">{cert.code.toLowerCase()}</td>
                        <td className="py-1 pr-4 text-foreground">{cert.name}</td>
                        <td className="py-1 pr-4 text-muted-foreground">{cert.provider}</td>
                        <td className={`py-1 pr-4 ${expired ? 'text-terminal-red' : 'text-terminal-green'}`}>
                          {expired ? 'Expired' : 'Active'}
                        </td>
                        <td className="py-1 pr-4 text-muted-foreground">{age(cert.issuedDate)}</td>
                        <td className="py-1 text-muted-foreground">
                          {cert.expiryDate === 'N/A' ? '<none>' : isoDate(cert.expiryDate)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="mt-6">
              <span className="text-muted-foreground">$ </span>
              <span className="text-secondary">open </span>
              <a
                href="https://www.credly.com/users/umesh-sanjay-torawane"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                credly.com/users/umesh-sanjay-torawane
              </a>
              <span className="text-muted-foreground"> # verify credentials</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
