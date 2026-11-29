using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HSMS.Domain.Domains
{
    public class UpdateuserPassword
    {
        public string? email { get; set; }

        public string? NewPassword { get; set; }

        public DateTimeOffset CreatedAt { get; set; }

        public UpdateuserPassword(string? emailid, string? newPasswords, DateTimeOffset createdAts)
        {
            email = emailid;
            NewPassword = newPasswords;
            CreatedAt = createdAts;
        }
    }
}
